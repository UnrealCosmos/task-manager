/**
 * APIFeatures - Utility class to handle filtering, sorting, and pagination
 * on Mongoose queries from URL query parameters.
 *
 * Usage:
 *   const features = new APIFeatures(Task.find(), req.query)
 *     .filter()
 *     .sort()
 *     .paginate();
 *   const tasks = await features.query;
 */
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;         // Mongoose query object
    this.queryString = queryString; // req.query from Express
  }

  filter() {
    // 1. Copy query params and remove reserved keywords
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach((field) => delete queryObj[field]);

    // 2. Support advanced filters: gte, gt, lte, lt
    // e.g. ?priority=high or ?dueDate[lte]=2024-12-31
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      // e.g. ?sort=priority,-createdAt  → sort by priority asc, createdAt desc
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      // Default: newest first
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  paginate() {
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = parseInt(this.queryString.limit, 10) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

module.exports = APIFeatures;

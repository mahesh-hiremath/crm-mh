import { Document, Model, FilterQuery } from 'mongoose';
import { IPaginationParams, IPaginatedResponse } from '../types';

export const paginate = async <T extends Document>(
  model: Model<T>,
  params: IPaginationParams,
  filter: FilterQuery<T> = {},
  populate?: string | string[]
): Promise<IPaginatedResponse<T>> => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    search,
    filters = {}
  } = params;

  // Build query
  let query = { ...filter, ...filters };

  // Add search functionality
  if (search) {
    query = {
      ...query,
      $or: [
        { $text: { $search: search } },
        // Fallback for models without text index
        ...Object.keys(model.schema.paths)
          .filter(path => 
            model.schema.paths[path].instance === 'String' &&
            !path.startsWith('_') &&
            path !== 'password'
          )
          .map(path => ({ [path]: new RegExp(search, 'i') }))
      ]
    };
  }

  // Calculate skip
  const skip = (page - 1) * limit;

  // Build sort object
  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

  // Execute queries
  let queryBuilder = model.find(query).sort(sort).skip(skip).limit(limit);
  
  if (populate) {
    queryBuilder = queryBuilder.populate(populate);
  }

  const [data, total] = await Promise.all([
    queryBuilder.exec(),
    model.countDocuments(query)
  ]);

  // Calculate pagination info
  const pages = Math.ceil(total / limit);
  const hasNext = page < pages;
  const hasPrev = page > 1;

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      pages,
      hasNext,
      hasPrev
    }
  };
};
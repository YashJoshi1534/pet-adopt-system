export interface PaginationResult<T> {
    data: T[];
    pagination: {
        total: number;
        page: number;
        pages: number;
        limit: number;
    };
}

export const paginate = async <T>(
    model: any,
    query: any,
    page: number,
    limit: number,
    populate: string | string[] | null = null,
    select: string | null = null
): Promise<PaginationResult<T>> => {
    const skip = (page - 1) * limit;

    let dbQuery = model.find(query);

    if (populate) {
        if (Array.isArray(populate)) {
            populate.forEach(p => dbQuery = dbQuery.populate(p));
        } else {
            dbQuery = dbQuery.populate(populate);
        }
    }

    if (select) {
        dbQuery = dbQuery.select(select);
    }

    const data = await dbQuery.skip(skip).limit(limit);
    const total = await model.countDocuments(query);

    return {
        data,
        pagination: {
            total,
            page,
            pages: Math.ceil(total / limit),
            limit
        }
    };
};

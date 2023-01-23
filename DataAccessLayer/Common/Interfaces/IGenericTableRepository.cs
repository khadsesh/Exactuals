using System;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IGenericTableRepository<T> where T : class
    {
        IEnumerable<T> GetAll();
        T GetByID(object id);
        List<T> FilterByParam(Expression<Func<T, bool>> predicate);
        void Insert(T obj);
        void Update(T obj);
        void Delete(int id);
    }
}

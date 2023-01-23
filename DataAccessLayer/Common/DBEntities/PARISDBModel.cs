using BusinessModelEntities.BaseEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessModelEntities.Common.DBEntities
{//
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="T">It is SP result set</typeparam>
    public class PARISDBModel<T>
    {
        private List<SearchContextEntity> _searchcontextList;
        private ExceptionMessage _PPCMessage;
        private T _PPCDBEntity;
        private List<T> _PPCDBEntityList;
        private int _SPStatus;
        private string _SPMessage;

        public List<SearchContextEntity> SearchContextList
        {
            get { return _searchcontextList; }
        }
        public ExceptionMessage Message
        {
            get { return _PPCMessage; }
        }
        public T Entity
        {
            get { return _PPCDBEntity; }
        }
        public int SPStatus
        {
            get { return _SPStatus; }
        }
        public string SPMessage
        {
            get { return _SPMessage; }
        }
        public List<T> EntityList
        {
            get { return _PPCDBEntityList; }
        }

        public PARISDBModel(ExceptionMessage message)
        {
            _PPCMessage = message;
        }

        public PARISDBModel(T entity, ExceptionMessage message)
        {
            _PPCMessage = message;
            _PPCDBEntity = entity;
        }

        public PARISDBModel(T entity, ExceptionMessage message, List<SearchContextEntity> searchcontextList = null)
        {
            _PPCMessage = message;
            _PPCDBEntity = entity;
            _searchcontextList = searchcontextList == null ? new List<SearchContextEntity>() : searchcontextList;
        }

        public PARISDBModel(T entity, int spStatus, string spMessage)
        {
            _SPMessage = spMessage;
            _SPStatus = spStatus;
            _PPCDBEntity = entity;
        }

        public PARISDBModel(T entity)
        {
            _PPCDBEntity = entity;
        }

        public PARISDBModel(List<T> entityList, int spStatus, string spMessage, ExceptionMessage message)
        {
            _PPCMessage = message;
            _SPMessage = spMessage;
            _SPStatus = spStatus;
            _PPCDBEntityList = entityList;
        }

        public PARISDBModel(int spStatus, string spMessage, ExceptionMessage message)
        {
            _SPMessage = spMessage;
            _SPStatus = spStatus;
        }

        public PARISDBModel(List<T> entityList)
        {
            _PPCDBEntityList = entityList;
        }
    }
}

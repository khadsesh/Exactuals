using BusinessModelEntities.BaseEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessModelEntities.Common.DBEntities
{
    public class MainViewModel<T> where T : class
    {
        private List<SearchContextEntity> _searchcontextList;
        private ExceptionMessage _PPCMessage;
        private T _PPCDBEntity;
        private List<T> _PPCDBEntityList;
        private object _SPStatus;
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
        public object SPStatus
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

        public MainViewModel(ExceptionMessage message)
        {
            _PPCMessage = message;
        }

        public MainViewModel(T entity, ExceptionMessage message)
        {
            _PPCMessage = message;
            _PPCDBEntity = entity;
        }

        public MainViewModel(T entity, ExceptionMessage message, List<SearchContextEntity> searchcontextList = null)
        {
            _PPCMessage = message;
            _PPCDBEntity = entity;
            _searchcontextList = searchcontextList == null ? new List<SearchContextEntity>() : searchcontextList;
        }

        public MainViewModel(T entity, object spStatus, string spMessage)
        {
            _SPMessage = spMessage;
            _SPStatus = spStatus;
            _PPCDBEntity = entity;
        }

        public MainViewModel(T entity)
        {
            _PPCDBEntity = entity;
        }

        public MainViewModel(List<T> entityList, object spStatus, string spMessage, ExceptionMessage message)
        {
            _PPCMessage = message;
            _SPMessage = spMessage;
            _SPStatus = spStatus;
            _PPCDBEntityList = entityList;
        }

        public MainViewModel(object spStatus, string spMessage, ExceptionMessage message)
        {
            _PPCMessage = message;
            _SPMessage = spMessage;
            _SPStatus = spStatus;
        }

        public MainViewModel(List<T> entityList)
        {
            _PPCDBEntityList = entityList;
        }

        public MainViewModel(List<T> entityList, ExceptionMessage message)
        {
            _PPCMessage = message;
            _PPCDBEntityList = entityList;
        }
    }
}

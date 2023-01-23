using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace WebUILayer.UnitTest
{
    public class TestDataGenerator
    {

        public SecurityApplicationEntity security { get; set; }
        public ExceptionMessage message { get; set; }
        public int id { get; set; }

        public static List<object[]> _dataForDelete = new List<object[]>
        {
            new object[]{  new TestDataGenerator{id =-1, message = new ExceptionMessage() } },
            new object[]{  new TestDataGenerator{id= 0 ,  message = new ExceptionMessage() } },
            new object[]{  new TestDataGenerator{id = 1, message = new ExceptionMessage() } },
            new object[]{  new TestDataGenerator{id =-1, message = null} },
            new object[]{  new TestDataGenerator{id= 0 ,  message = null} },
            new object[]{  new TestDataGenerator{id = 1, message = null } },
        };
        public static List<object[]> _data = new List<object[]>
        {
            new object[]{  new TestDataGenerator{security = new SecurityApplicationEntity(), message = new ExceptionMessage() } },
            new object[]{  new TestDataGenerator{security = new SecurityApplicationEntity(), message =null } },
            new object[]{  new TestDataGenerator{security = null, message =null } },
            new object[]{  new TestDataGenerator{security = null, message = new ExceptionMessage() } }
        };

        public static IEnumerable<object[]> GetTestData()
        {
            return _data;
        }

        public static object GetTestDataForDelete()
        {
            return _dataForDelete;
        }
    }
}

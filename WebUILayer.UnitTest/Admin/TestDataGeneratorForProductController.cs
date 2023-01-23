using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace WebUILayer.UnitTest
{
    public class TestDataGeneratorForProductController
    {

        public ProductDetailEntity product { get; set; }
        public ExceptionMessage message { get; set; }
        public int id { get; set; }

      
        public static List<object[]> _data = new List<object[]>
        {
            new object[]{  new TestDataGeneratorForProductController { product = new ProductDetailEntity { ResultViewType = 2 }, message = new ExceptionMessage() } },
            new object[]{  new TestDataGeneratorForProductController { product = new ProductDetailEntity { ResultViewType = 1 }, message = new ExceptionMessage() } },
        };

        public static List<object[]> _recordData = new List<object[]>
        {
          
            new object[]{  new TestDataGeneratorForProductController { product = new ProductDetailEntity { ResultViewType = 1 }, message = new ExceptionMessage() } },
        };

        public static IEnumerable<object[]> GetTestDataForGridSearch()
        {
            return _data;
        }

        public static IEnumerable<object[]> GetTestDataForRecordDetail()
        {
            return _recordData;
        }



    }
}

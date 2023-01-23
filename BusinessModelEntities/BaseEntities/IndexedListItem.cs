using System.ComponentModel.DataAnnotations;

namespace BusinessModelEntities.BaseEntities
{

    public class IndexedListItem
    {
        public int MyIndex { get; set; }
        public int MainGridIndex { get; set; }
        public object PrimaryKey { get; set; }
    }

    public class EFIndexedListItem
    {
        [Key]
        public int Id { get; set; }
    }
}

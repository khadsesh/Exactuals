using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SourceTablesDataOriginBaseEntity : BaseEntity
    {
        public string DataOriginSourceCode { get; set; }
        public string Description { get; set; }
    }

    public class SourceTablesDataOriginEntity : SourceTablesDataOriginBaseEntity
    {        
        public string DataOriginCode { get; set; }
        public string CommonCode { get; set; }        
        public string DataOriginTypeCode { get; set; }
    }

    public class SourceTablesDataOriginSourceEntity : SourceTablesDataOriginBaseEntity
    {     
    }
}
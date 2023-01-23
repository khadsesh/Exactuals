using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingCalcMasterGLCodeEntity : BaseEntity
    {
        public string GLCode { get; set; }
        public string GLItemCode { get; set; }
        public int ReverseSign { get; set; }
        public int HvArCalcRulesGLId { get; set; }
        public string Source { get; set; }
        public string ItemCode { get; set; }
        public string ItemDescription { get; set; }
        public int ItemCategoryCode { get; set; }
        public int GLIndicator { get; set; }
        public int ReverseSignAdd { get; set; }
        public int ModuleType { get; set; }
        public int GLIND { get; set; }
    }
}
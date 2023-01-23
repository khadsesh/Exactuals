using System;
namespace DataAccessLayer.Admin.DBEntities
{
    public  class npc_sp_com_getsec_appl_Result
    {
        public int application_id { get; set; }
        public string application_desc { get; set; }
        public Nullable<int> presentation_order { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }    
}

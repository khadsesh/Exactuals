using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_vendorid_Result
    {
        public string Corp_Name { get; set; }
        public string TaxID { get; set; }
        public string Talent_Name { get; set; }
        public string SSN { get; set; }
        public string empl_class { get; set; }
        public string empl_id { get; set; }
        public string vendor_id { get; set; }
        public Nullable<short> empl_rcd { get; set; }
        public int stk_id { get; set; }
        public Nullable<int> related_stk_id { get; set; }
        public int New_Flag { get; set; }
        public string legacy_id { get; set; }
    }
}

using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getmkt_itemcodeothdetail_Result
    {
        [Column("")]
        public string item_cd { get; set; }        
        public string ITMREL_parent_item_cd { get; set; }        
        public string ITMREL_parent_level_nbr { get; set;}
        public string item_desc { get; set; }
        public string event_cd { get; set; }
        public Nullable<int> expression_id { get; set; }
        public Nullable<int> item_category_cd { get; set;}
        public string unit_of_measurement_cd { get; set; }
        public bool auto_ind { get; set; }        
        public string expression { get; set; }        
        public string Dconstant { get; set; }        
        public string Sconstant { get; set; }        
        public Nullable<decimal> Nconstant { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}

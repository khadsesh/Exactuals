using System;

namespace DataAccessLayer.Participations.DBEntities
{

    public class npc_sp_par_int_stmt_preprocess_Result
    {
        public int process_stmt_id { get; set; }
        public string no_column_name1 { get; set; }
        public int process_seq_nbr { get; set; }
        public int calculate { get; set; }
        public string statement { get; set; }
        public string net_Gross_ind { get; set; }
        public string part_desc { get; set; }
        public string prev_calc { get; set; }

    }
    public class npc_sp_par_upd_batreq_submit_Result { }

    public class npc_sp_par_init_getstmt_prod_Result
    {
        public int product_id { get; set; }
        public string product_Title { get; set; }
        public string no_column_name1 { get; set; }
        public string no_column_name2 { get; set; }
        public string no_column_name3 { get; set; }

    }

    public class npc_sp_com_getproducttype_Result
    {
        public string Product_Type { get; set; }
        public string Family_Title { get; set; }
        public string Family_MPM_Number { get; set; }
        public string Product_Title { get; set; }
        public string Product_MPM_Number { get; set; }
        public string Episode_Title { get; set; }
        public string Episode_MPM_Number { get; set; }
    }
    public class npc_sp_par_init_updstmt_prod_Result { }
}
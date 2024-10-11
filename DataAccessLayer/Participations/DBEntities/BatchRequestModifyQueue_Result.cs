using System;
namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_get_batreq_list_Result
    {
        public int? position { get; set; }
        public string request_id_format { get; set; }
        public string title { get; set; }
        public string day_Dt { get; set; }
        public string created_Dt { get; set; }
        public string created_by { get; set; }
        public string status_Desc { get; set; }
        public string comments { get; set; }
        public string process_time { get; set; }
        public int? request_id { get; set; }
        public int? request_priority { get; set; }
        public bool hold_ind { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public int? group_id { get; set; }
        public string process_mode { get; set; }
    }

    public class npc_sp_par_upd_batreq_assign_usrpriority_Result { }
    public class npc_sp_par_upd_batreq_Resequence_Result { }

    public class npc_sp_par_del_batchreq_Result { }
}

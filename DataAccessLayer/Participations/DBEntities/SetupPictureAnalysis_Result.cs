namespace DataAccessLayer.Participations.DBEntities
{
    #region Setup Picture Analysis Headings & Assign Item / Label Codes / Channels
    public class npc_sp_par_getset_sch1acolassign_Result
    {
        public string child { get; set; }
        public string parent { get; set; }
        public string desc1 { get; set; }
        public string flag { get; set; }
        public string id1 { get; set; }
        public int col3_id { get; set; }
        public int col2_id { get; set; }
        public int col1_id { get; set; }
        public int lvl { get; set; }
    }

    public class npc_sp_par_getset_sch1acoldetail_Result
    {
        public string desc1 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int sp_ind { get; set; }
    }

    public class npc_sp_par_updset_sch1acoldetail_Result { }

    public class npc_sp_par_getset_sch1acolitmassign_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
    }

    public class npc_sp_par_getset_sch1acolitmunassign_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
    }

    public class npc_sp_par_updset_sch1acolitmassign_Result { }

    public class npc_sp_par_getset_sch1b_labelassign_Result
    {
        public string label_cd { get; set; }
        public string label_desc { get; set; }
    }

    public class npc_sp_par_updset_sch1b_labelassign_Result { }

    public class npc_sp_par_getset_sch1b_channelassign_Result
    {
        public int dist_channel_id { get; set; }
        public string dist_channel_desc { get; set; }
    }

    public class npc_sp_par_updset_sch1b_channelassign_Result { }
    #endregion

    #region Setup Picture Analysis Profitability Analysis
    public class npc_sp_par_getset_profitrowlst_Result
    {
        public string row_desc { get; set; }
        public int exp_id { get; set; }
        public int seq_nbr { get; set; }
    }

    public class npc_sp_par_updset_profitrowordrseq_Result { }

    public class npc_sp_par_getset_profitrowdetail_Result
    {
        public string row_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_updset_profitrowdetail_Result { }

    public class npc_sp_par_getset_profitrowitmassign_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
    }

    public class npc_sp_par_getset_profitrowitmunassign_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
    }

    public class npc_sp_par_updset_profitrowitmunassign_Result { }
    #endregion

    #region Schedule 
    public class npc_sp_par_getset_sch1alst_Result
    {
        public string desc1 { get; set; }
        public int row_nbr { get; set; }
        public string rpt_cd { get; set; }
        public int terr_template_id { get; set; }
    }

    public class npc_sp_par_getset_sch1arowdetail_Result
    {
        public string desc1 { get; set; }
        public int indent_level { get; set; }
        public bool breakout_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }

    public class npc_sp_par_updset_sch1arowdetail_Result { }

    public class npc_sp_par_getset_sch1atemp_Result
    {
        public int terr_template_id { get; set; }
    }
    #endregion
}

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsuspnd_errdetail_Result
    {
        public string source_cd { get; set; }
        public string sourcetype { get; set; }
        public string frequency { get; set; }
        public string source_schedule_date_time { get; set; }
        public string errcd { get; set; }
        public decimal amt { get; set; }
        public string Err_desc { get; set; }
        public string PI_PIC_NBR_TYPE { get; set; }
        public string PI_PIC_NBR { get; set; }
        public string PI_PIC_TITLE { get; set; }
        public string GL_ACCT_CD { get; set; }
        public string GL_ACCT_DESC { get; set; }
        public string R2M_CD { get; set; }
        public string ERA_TERR_CD { get; set; }
        public string US_ITD_AMT { get; set; }
        public string US_ITD_UNIT { get; set; }
    }
}
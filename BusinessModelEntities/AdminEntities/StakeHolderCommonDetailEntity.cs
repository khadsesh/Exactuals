using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class StakeHolderCommonDetailEntity: BaseEntity
    {
        public  Nullable<bool> defaultInd { get; set; }
        public bool defaultAdd { get; set; }
        public int stkRoleId { get; set; }
        public int stkRoleCd { get; set; }
        public int addrId { get; set; }
        public string address { get; set; }
        public string addrType { get; set; }
        public int phoneId { get; set; }
        public string phoneNbr { get; set; }
        public string phoneType { get; set; }

        public int? pStkid { get; set; }
        public int? pStkRoleId { get; set; }
        public string pChk { get; set; }
        public int? pRolecd { get; set; }

        public bool domesticInd { get; set; }
        public Nullable<int> systemCd { get; set; }
        public string commonCd { get; set; }
        public string addr1 { get; set; }
        public string addr2 { get; set; }
        public string addr3 { get; set; }
        public string addr4 { get; set; }
        public string city { get; set; }
        public Nullable<int> domesticStateCd { get; set; }
        public string foreignState { get; set; }
        public string zip { get; set; }
        public string country { get; set; }
    }
}

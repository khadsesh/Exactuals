using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getcolumns_Result
    {
        public string TABLE_QUALIFIER { get; set; }
        public string TABLE_OWNER { get; set; }
        public string TABLE_NAME { get; set; }
        public string CNAME { get; set; }
        public string COLUMN_NAME { get; set; }
        public short DATA_TYPE { get; set; }
        public string TYPE_NAME { get; set; }
        public int PRECISION { get; set; }
        public int LENGTH { get; set; }
        public short SCALE { get; set; }
        public int NUM_PREC_RADIX { get; set; }
        public short NULLABLE { get; set; }
        public string REMARKS { get; set; }
        public string COLUMN_DEF { get; set; }
        public short SQL_DATA_TYPE { get; set; }
        public short SQL_DATETIME_SUB { get; set; }
        public string CHAR_OCTET_LENGTH { get; set; }
        public int ORDINAL_POSITION { get; set; }
        public string IS_NULLABLE { get; set; }
        public byte SS_DATA_TYPE { get; set; }



    }
}

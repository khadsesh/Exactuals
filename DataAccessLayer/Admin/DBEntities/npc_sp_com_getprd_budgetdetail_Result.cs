using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public  class npc_sp_com_getprd_budgetdetail_Result
    {
        public decimal? default_overall_budget_amt { get; set; }
        public decimal? above_line_budget_amt { get; set; }
        public decimal? below_line_budget_amt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }

    }
}

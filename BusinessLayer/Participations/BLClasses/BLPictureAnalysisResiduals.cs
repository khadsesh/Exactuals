using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.Participations.BLClasses
{

    public class BLPictureAnalysisResiduals : IBLPictureAnalysisResiduals
    {
        private readonly IPictureAnalysisResidualsRepository _PictureAnalysisResidualsRepo;

        public BLPictureAnalysisResiduals(IPictureAnalysisResidualsRepository PictureAnalysisResidualsRepo)
        {
            _PictureAnalysisResidualsRepo = PictureAnalysisResidualsRepo;
        }

        public List<PictureAnalysisResidualsEntity> GetRecordList(PictureAnalysisResidualsEntity searchContext, ExceptionMessage message)
        {
            List<PictureAnalysisResidualsEntity> modelData = new List<PictureAnalysisResidualsEntity>();
            List<PictureAnalysisResidualsEntity> tempModelData = new List<PictureAnalysisResidualsEntity>();
            tempModelData = _PictureAnalysisResidualsRepo.GetSPData(new
            {
                @pgroup_id = searchContext.GroupId,
                @pproduct_id = searchContext.ProductId,
                @pPeriod_Ending = searchContext.PeriodEnding,
                @pguild_Cd = searchContext.GuildCode,
                @pAll_Products_ind = searchContext.AllProductIndicator
            }, message).EntityList;

            if (tempModelData.Count != 0)
            {
                for (int i = 0; i < tempModelData[0].ProductCount; i++)
                    tempModelData.Add(new PictureAnalysisResidualsEntity());
            }
            bool blnFlag = false;
            decimal? Res_Oblig_amt = 0, Res_Pen_Amt = 0, Part_Oblig_Amt = 0, Part_Pen_Amt = 0, Diff_Amt = 0;
            int count = 0;
            foreach (PictureAnalysisResidualsEntity r in tempModelData)
            {
                PictureAnalysisResidualsEntity o = new PictureAnalysisResidualsEntity();
                o.ProductId = r.ProductId;
                o.ProductTitle = r.ProductTitle;
                o.GuildStakeholderRoleId = r.GuildStakeholderRoleId;
                o.SName = r.SName;
                o.VersionId = r.VersionId;
                o.DayId = r.DayId;
                o.NoColumnName1 = r.NoColumnName1;
                o.ResidualsObligation = r.ResidualsObligation;
                o.ResidualsPension = r.ResidualsPension;
                o.ResidualsStatus = r.ResidualsStatus;
                o.ParticipationObligation = r.ParticipationObligation;
                o.ParticipationPension = r.ParticipationPension;
                o.Difference = r.Difference;
                o.ProductCount = r.ProductCount;
                o.NoColumnName2 = r.NoColumnName2;
                o.NoColumnName3 = r.NoColumnName3;
                o.NoColumnName4 = r.NoColumnName4;
                o.NoColumnName5 = r.NoColumnName5;
                o.Difference2 = r.Difference2;
                modelData.Add(o);
                if (tempModelData.Count == 0 || count != 0)
                {
                    Res_Oblig_amt = Res_Oblig_amt + Convert.ToDecimal(modelData[count - 1].NoColumnName4);
                    Res_Pen_Amt = Res_Pen_Amt + Convert.ToDecimal(modelData[count - 1].NoColumnName5);
                    Part_Oblig_Amt = Part_Oblig_Amt + Convert.ToDecimal(modelData[count - 1].NoColumnName2);
                    Part_Pen_Amt = Part_Pen_Amt + Convert.ToDecimal(modelData[count - 1].NoColumnName3);
                    Diff_Amt = Diff_Amt + Convert.ToDecimal(modelData[count - 1].Difference2);

                    if (tempModelData.Count != 0 && count != 0)
                    {
                        if (tempModelData[count].ProductTitle == tempModelData[count - 1].ProductTitle)
                            modelData[count].ProductTitle = "";
                        else
                            blnFlag = true;
                    }
                    else
                        blnFlag = true;
                    if (searchContext.SummarizeByProduct == 1 && ((count) != tempModelData.Count))
                    {
                        if (tempModelData[count].ProductTitle != tempModelData[count - 1].ProductTitle)
                            blnFlag = true;
                        else
                            blnFlag = false;
                    }
                    if (searchContext.SummarizeByProduct == 1 && (blnFlag || (count == tempModelData.Count) || tempModelData.Count == 0))
                    {
                        modelData[count].ProductId = null;
                        modelData[count].ProductTitle = "";
                        modelData[count].GuildStakeholderRoleId = "";
                        modelData[count].SName = "";
                        modelData[count].VersionId = null;
                        modelData[count].DayId = null;
                        modelData[count].NoColumnName1 = "";
                        modelData[count].ResidualsObligation = Res_Oblig_amt.ToString();
                        modelData[count].ResidualsPension = Res_Pen_Amt.ToString();
                        modelData[count].ResidualsStatus = "";
                        modelData[count].ParticipationObligation = Part_Oblig_Amt.ToString();
                        modelData[count].ParticipationPension = Part_Pen_Amt.ToString();
                        modelData[count].Difference = Diff_Amt.ToString();
                        modelData[count].ProductCount = r.ProductCount;
                        Res_Oblig_amt = 0;
                        Res_Pen_Amt = 0;
                        Part_Oblig_Amt = 0;
                        Part_Pen_Amt = 0;
                        Diff_Amt = 0;
                        blnFlag = false;
                    }
                }
                count++;
            }
            tempModelData = null;
            return modelData;
        }
    }
}

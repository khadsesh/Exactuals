using System.Configuration;

namespace WebUILayer.Utilities
{
    public interface IConfig
    {
        string STGAdjustmentFolderPath { get; }
        string PARAbstractPdfPath { get; }
    }

    public class Config : IConfig
    {
        public string STGAdjustmentFolderPath => ConfigurationManager.AppSettings["STGAdjustmentFolderPath"];
        public string PARAbstractPdfPath => ConfigurationManager.AppSettings["PARAbstractPdfPath"];
    }
}
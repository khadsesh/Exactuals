using System;

namespace BusinessModelEntities.Common
{
    public class AutoCompleteItem
    {
        public Int32? ItemValue { get; set; }
        public string ItemData { get; set; }
        public string SortOrder { get; set; }
    }

    public class AutoCompleteStrItem
    {
        public string ItemValue { get; set; }
        public string ItemData { get; set; }
        public string Sort { get; set; }
    }

    public class AutoCompleteBoolItem
    {
        public Boolean Value { get; set; }
        public string Label { get; set; }
        public string sort { get; set; }

    }
    public class AutoCompleteComplexItem : AutoCompleteStrItem
    {
        public string ItemAbbreviation { get; set; }
    }
}

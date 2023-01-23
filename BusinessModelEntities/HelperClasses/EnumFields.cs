namespace BusinessModelEntities.HelperClasses
{
    public enum ActionFlags
    {
        Add = 1,
        Update = 2,
        Delete = 3,
        ReActivate = 4,
        Search = 5
    };

    public enum MarketSystemCodesActivity
    {
        AutocompleteCommonCode = 1,
        Autocomplete = 2        
    }

    public enum MarketSystemCodesNetActivity
    {
        Autocomplete = 1
    }

    public enum Preferences
    {
        GridDefinition = 1,
        SearchDefinition = 2,
        Favourites = 3,
        DefaultScreenDefinition = 4
    }

    public enum CriteriaType
    {
        Numeric=1,
        String =2,
        Equal = 3
    }

    public enum CriteriaValue
    {
        ProductType = 1,
        Level = 2, 
        ParisProductType = 3, 
        PISYSNUMD = 4 ,
    }

    public enum YesNoFlag
    {
        Yes = 1,
        No = 2,
    }

    public enum SPParamType
    {
        Structured = 1,
        Common = 2,
    }

    public enum SQLExceptions
    {
        Generic = 50000,
        ExecutePermission = 229
    }
}
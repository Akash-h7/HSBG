namespace OBS;

context M {
        @cds.persistence.exists
        @cds.persistence.calcview
        entity GETALLMASTERDATA {
                key PKMID : Integer      @title: 'PKMID: Primary Key Master ID';
                    MSTID : Integer      @title: 'MSTID: Master ID';
                    ENTYP : String(500)  @title: 'ENTYP: English Type';
                    FRTYP : String(500)  @title: 'FRTYP: French Type';
                    ENTXT : String(1000) @title: 'ENTXT: Text English Lang';
                    FRTXT : String(1000) @title: 'FRTXT: Text French Lang';
                    SBTYP : String(500)  @title: 'SBTYP: Sub Type';
                    FRSTP : String(500)  @title: 'FRSTP: French Sub Type';
                    TYPID : Int16        @title: 'TYPID: Information Type ID';
                    CLMID : Int16        @title: 'CLMID: Column Id';
                    APTYP : String(100)  @title: 'APTYP: Application Type';
                    ISACT : String(50)   @title: 'ISACT: Is Active Inactive (MSTID)';
                    ISSTC : String(1)    @title: 'ISSTC: Is Static (Yes =1/ No =0)';
        }

        @cds.persistence.exists
        @cds.persistence.calcview
        entity GETALLRESPONSEFIELDMASTERDATA {
                key PMKID : Integer      @title: 'PMKID: Response Primary Key';
                    RESID : Integer      @title: 'RESID: Response Master ID';
                    ITYPE : Integer      @title: 'ITYPE: Intake - Type Safety Observation Intake = 1 / Driver Safety Intake = 2 (Master Id)';
                    RESEN : String(1000) @title: 'RESEN: Response Text English Lang';
                    RESFR : String(1000) @title: 'RESFR: Response Text French Lang';
                    TYPID : Int16        @title: 'TYPID: Information Type ID';
                    CLMID : Int16        @title: 'CLMID: Column Id';
                    UISEQ : Int16        @title: 'UISEQ: Sequence for Radio Button Direct Binding';
                    ISACT : String(50)   @title: 'ISACT: Is Active/Inactive';
        }

        @cds.persistence.exists
        @cds.persistence.calcview
        entity GETALLTYPEOFSAFETYMASTERDATA {
                    PKMID : Integer      @title: 'PKMID: Type of Safety Tabs Primary Key';
                    TSFID : Integer      @title: 'TSFID: Master ID Type of Safety Tabs';
                    ITYPE : Integer      @title: 'ITYPE: Intake - Type Safety Observation Intake = 1 / Driver Safety Intake = 2 (Master Id)';
                key ENTXT : String(1000) @title: 'ENTXT: Safety Text English Lang';
                key FRTXT : String(1000) @title: 'FRTXT: Safety Text French Lang';
                    TYPID : Integer      @title: 'TYPID: Information Type ID';
                    CLMID : Integer      @title: 'CLMID: Column Id';
                key ISACT : String(50)   @title: 'ISACT: Is Active/Inactive';
        }

        @cds.persistence.exists
        @cds.persistence.calcview
        entity GETENCRYPTIONKEY {
                key MSTID : Integer     @title: 'MSTID: Master ID';
                    ENKEY : String(500) @title: 'ENKEY: English Type';
        }
}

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

        @cds.persistence.exists
        @cds.persistence.calcview
        entity GETDRIVERQUESTIONSTABSMASTERDATA {
                key QDRID   : Integer      @title: 'QDRID: Question ID Primary Key';
                    QMSID   : Integer      @title: 'QMSID: Question Master ID primary Key';
                    TSFID   : Integer      @title: 'TSFID: Type of Safety Tabs Primary Key Master ID';
                    ITMNO   : String(30)   @title: 'ITMNO: Item No. (Eg- D1.01, 1.01)';
                    ENTYP   : String(1000) @title: 'ENTYP: English Type (Coaching/Purpose/Car/Tombstone)';
                    FRTYP   : String(1000) @title: 'FRTYP: French Type (Coaching/Purpose/Car/Tombstone)';
                    COACH   : String(5000) @title: 'COACH: Text English Lang Coaching Question';
                    COCFR   : String(5000) @title: 'COCFR: Text French Lang Coaching Question';
                    PURPS   : String(5000) @title: 'PURPS: Purpose / Coaching Intent English';
                    PURFR   : String(5000) @title: 'PURFR: Purpose / Coaching Intent French';
                    TYPID   : Int16        @title: 'TYPID: Information Type ID';
                    CLMID   : Int16        @title: 'CLMID: Column Id';
                    FLGRS   : Int16        @title: 'FLGRS: Observation Response Type Flag -> Radion Button = 1, Drop Down = 2, Text Box = 3,  Rating (Star) = 4,Combo Box = 5, Multi-Combo Box = 6 (Master ID)';
                    LNKID   : Int16        @title: 'LNKID: Observation Link ID (Type ID of Master Table - OBS_M_RESPO)';
                    ENTXT   : String(1000) @title: 'ENTXT: Safety Text English Lang';
                    FRTXT   : String(1000) @title: 'FRTXT: Safety Text French Lang';
                    CLMID_1 : Int16        @title: 'CLMID_1: Column Id';
                    ENTXT_1 : String(1000) @title: 'ENTXT_1: Text English Lang';
                    FRTXT_1 : String(1000) @title: 'FRTXT_1: Text French Lang';
        }
}

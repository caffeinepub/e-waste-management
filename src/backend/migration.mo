import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  type EwasteItem = {
    itemType : Text;
    brand : Text;
    condition : Text;
    disposalDate : Time.Time;
    method : Text;
    user : Principal;
  };

  type DisposalCenter = {
    name : Text;
    address : Text;
    acceptedItems : [Text];
    contactDetails : Text;
  };

  type OldActor = {
    ewasteItems : List.List<EwasteItem>;
    disposalCenters : List.List<DisposalCenter>;
  };

  type NewActor = {};

  public func run(_old : OldActor) : NewActor {
    {};
  };
};

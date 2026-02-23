import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import List "mo:core/List";

actor {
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

  type UserImpactStats = {
    totalItemsDisposed : Nat;
    estimatedEnvironmentalImpact : Nat;
    disposalActivityOverTime : [(Text, Time.Time)];
  };

  module EwasteItem {
    public func compare(e1 : EwasteItem, e2 : EwasteItem) : Order.Order {
      Text.compare(e1.itemType, e2.itemType);
    };
  };

  module DisposalCenter {
    public func compare(dc1 : DisposalCenter, dc2 : DisposalCenter) : Order.Order {
      Text.compare(dc1.name, dc2.name);
    };
  };

  let ewasteItems = List.empty<EwasteItem>();
  let disposalCenters = List.empty<DisposalCenter>();

  public shared ({ caller }) func addEwasteItem(itemType : Text, brand : Text, condition : Text, method : Text) : async () {
    let newItem : EwasteItem = {
      itemType;
      brand;
      condition;
      disposalDate = Time.now();
      method;
      user = caller;
    };
    ewasteItems.add(newItem);
  };

  public shared ({ caller }) func addDisposalCenter(name : Text, address : Text, acceptedItems : [Text], contactDetails : Text) : async () {
    let newCenter : DisposalCenter = {
      name;
      address;
      acceptedItems;
      contactDetails;
    };
    disposalCenters.add(newCenter);
  };

  public query ({ caller }) func getUserEwasteItems() : async [EwasteItem] {
    ewasteItems.filter(func(item) { item.user == caller }).toArray().sort();
  };

  public query ({ caller }) func getAllDisposalCenters() : async [DisposalCenter] {
    disposalCenters.toArray().sort();
  };

  public query ({ caller }) func getUserImpactStats() : async UserImpactStats {
    let userItems = ewasteItems.filter(func(item) { item.user == caller });

    {
      totalItemsDisposed = userItems.size();
      estimatedEnvironmentalImpact = userItems.size() * 10;
      disposalActivityOverTime = userItems.map(func(item) { (item.itemType, item.disposalDate) }).toArray();
    };
  };
};

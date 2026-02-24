import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Migration "migration";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Int "mo:core/Int";

(with migration = Migration.run)
actor {
  type Checkpoint = {
    position : (Float, Float, Float);
    courseId : Nat;
  };

  type CourseProgress = {
    lastCheckpoint : ?Checkpoint;
    startTime : Time.Time;
    isCompleted : Bool;
  };

  type LeaderboardEntry = {
    user : Principal;
    time : Time.Time;
  };

  module LeaderboardEntry {
    public func compare(a : LeaderboardEntry, b : LeaderboardEntry) : Order.Order {
      Int.compare(a.time, b.time);
    };
  };

  let progressMap = Map.empty<Principal, CourseProgress>();
  let leaderboardMap = Map.empty<Nat, [LeaderboardEntry]>();

  public shared ({ caller }) func reachCheckpoint(position : (Float, Float, Float), courseId : Nat) : async () {
    let checkpoint : Checkpoint = {
      position;
      courseId;
    };

    let currentProgress = switch (progressMap.get(caller)) {
      case (null) {
        {
          lastCheckpoint = ?checkpoint;
          startTime = Time.now();
          isCompleted = false;
        };
      };
      case (?progress) {
        { progress with lastCheckpoint = ?checkpoint };
      };
    };

    progressMap.add(caller, currentProgress);
  };

  public shared ({ caller }) func completeCourse(courseId : Nat) : async () {
    let finishTime = Time.now();
    let courseProgress = switch (progressMap.get(caller)) {
      case (null) {
        {
          lastCheckpoint = null;
          startTime = finishTime;
          isCompleted = true;
        };
      };
      case (?progress) {
        { progress with isCompleted = true };
      };
    };

    progressMap.add(caller, courseProgress);

    let newEntry : LeaderboardEntry = {
      user = caller;
      time = finishTime - courseProgress.startTime;
    };

    let existingEntries = switch (leaderboardMap.get(courseId)) {
      case (null) { [newEntry] };
      case (?entries) {
        entries.concat([newEntry]);
      };
    };

    leaderboardMap.add(courseId, existingEntries);
  };

  public query ({ caller }) func getLeaderboard(courseId : Nat) : async [LeaderboardEntry] {
    let entries = switch (leaderboardMap.get(courseId)) {
      case (null) { [] };
      case (?entries) { entries };
    };
    entries.sort();
  };

  public query ({ caller }) func getCheckpoint() : async ?Checkpoint {
    switch (progressMap.get(caller)) {
      case (null) { null };
      case (?progress) { progress.lastCheckpoint };
    };
  };
};

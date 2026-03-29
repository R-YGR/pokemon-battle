import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Game = {
    title : Text;
    genre : Text;
    platform : Text;
    status : Text; // playing/completed/backlog
  };

  type Match = {
    opponent : Text;
    result : Text; // win/loss/draw
    kills : Nat;
    deaths : Nat;
    timePlayed : Nat;
    timestamp : Int;
  };

  type Achievement = {
    name : Text;
    description : Text;
    unlockDate : Int;
  };

  type Stats = {
    kdRatio : Float;
    hoursPlayed : Nat;
    winPercentage : Float;
  };

  type Profile = {
    username : Text;
    level : Nat;
    profileId : Principal;
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      switch (Nat.compare(profile2.level, profile1.level)) {
        case (#equal) { Text.compare(profile1.username, profile2.username) };
	      case (order) { order };
      };
    };

    public func compareByUsername(profile1 : Profile, profile2 : Profile) : Order.Order {
      Text.compare(profile1.username, profile2.username);
    };
  };

  type PlayerData = {
    profile : Profile;
    games : [Game];
    stats : Stats;
    matches : [Match];
    achievements : [Achievement];
  };

  module PlayerData {
    public func compareByProfile(playerData1 : PlayerData, playerData2 : PlayerData) : Order.Order {
      Profile.compare(playerData1.profile, playerData2.profile);
    };
  };

  // Persistent storage
  let players = Map.empty<Principal, PlayerData>();

  // Accept calls from administrators only.
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func createProfile(username : Text, level : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };

    let newProfile : Profile = {
      username;
      level;
      profileId = caller;
    };

    let stats : Stats = {
      kdRatio = 0;
      hoursPlayed = 0;
      winPercentage = 0;
    };

    let playerData : PlayerData = {
      profile = newProfile;
      games = [];
      stats;
      matches = [];
      achievements = [];
    };

    players.add(caller, playerData);
  };

  public query ({ caller }) func getProfile(id : Principal) : async Profile {
    if (caller != id and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };

    switch (players.get(id)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) { data.profile };
    };
  };

  public query ({ caller }) func getAllProfiles() : async [Profile] {
    players.values().toArray().map(func(playerData) { playerData.profile }).sort(Profile.compareByUsername);
  };

  // Library
  public shared ({ caller }) func addGame(game : Game) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add games");
    };

    switch (players.get(caller)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) {
        let updatedGames = data.games.concat([game]);
        let updatedPlayerData : PlayerData = {
          profile = data.profile;
          games = updatedGames;
          stats = data.stats;
          matches = data.matches;
          achievements = data.achievements;
        };
        players.add(caller, updatedPlayerData);
      };
    };
  };

  public query ({ caller }) func getGames(userId : Principal) : async [Game] {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own games");
    };

    switch (players.get(userId)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) { data.games };
    };
  };

  public shared ({ caller }) func addMatch(opponent : Text, result : Text, kills : Nat, deaths : Nat, timePlayed : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add matches");
    };

    let match : Match = {
      opponent;
      result;
      kills;
      deaths;
      timePlayed;
      timestamp = Time.now();
    };

    switch (players.get(caller)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) {
        let updatedMatches = data.matches.concat([match]);
        let updatedPlayerData : PlayerData = {
          profile = data.profile;
          games = data.games;
          stats = data.stats;
          matches = updatedMatches;
          achievements = data.achievements;
        };
        players.add(caller, updatedPlayerData);
      };
    };
  };

  public query ({ caller }) func getMatches(id : Principal) : async [Match] {
    if (caller != id and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own matches");
    };

    switch (players.get(id)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) { data.matches };
    };
  };

  public shared ({ caller }) func addAchievement(name : Text, description : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add achievements");
    };

    let achievement : Achievement = {
      name;
      description;
      unlockDate = Time.now();
    };

    switch (players.get(caller)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) {
        let updatedAchievements = data.achievements.concat([achievement]);
        let updatedPlayerData : PlayerData = {
          profile = data.profile;
          games = data.games;
          stats = data.stats;
          matches = data.matches;
          achievements = updatedAchievements;
        };
        players.add(caller, updatedPlayerData);
      };
    };
  };

  public query ({ caller }) func getAchievements(id : Principal) : async [Achievement] {
    if (caller != id and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own achievements");
    };

    switch (players.get(id)) {
      case (null) { Runtime.trap("Player does not exist") };
      case (?data) { data.achievements };
    };
  };

  public query ({ caller }) func getLeaderboard() : async [Profile] {
    players.values().toArray().sort(PlayerData.compareByProfile).map(func(playerData) { playerData.profile });
  };
};

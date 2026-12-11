// Local expansion sprites that are not in Showdown's shared sprite sheets.
(function () {
  var localSprites = {
    mosslax: "snorlax-mosslax",
    rotomstereo: "rotom-stereo",
    flabebegreen: "flabebe-green",
    flabebepink: "flabebe-pink",
    flabebepurple: "flabebe-purple",
    flabebeblack: "flabebe-black",
    floetteblack: "floette-black",
    floettegreen: "floette-green",
    floettepink: "floette-pink",
    floettepurple: "floette-purple",
    florgesblack: "florges-black",
    florgesgreen: "florges-green",
    florgespink: "florges-pink",
    florgespurple: "florges-purple",
    lombrebrown: "lombre-brown",
    lombredarkgreen: "lombre-darkgreen",
    lombrepurple: "lombre-purple",
    lotad: "lotad",
    lotadbrown: "lotad-brown",
    lotaddarkgreen: "lotad-darkgreen",
    lotadpurple: "lotad-purple",
    ludicolobrown: "ludicolo-brown",
    ludicolodarkgreen: "ludicolo-darkgreen",
    ludicolopurple: "ludicolo-purple",
    gholdengosilver: "gholdengo-silver",
    gholdengobronze: "gholdengo-bronze",
    gholdengooxidized: "gholdengo-oxidized",
    bergmiteblackice: "bergmite-black-ice",
    avaluggblackice: "avalugg-black-ice",
    avalugghisuiblackice: "avalugg-hisui-black-ice",
    sandshrewalolablackice: "sandshrew-alola-black-ice",
    sandslashalolablackice: "sandslash-alola-black-ice",
    meowthgalarrosegold: "meowth-galar-rose-gold",
    perrserkerrosegold: "perrserker-rose-gold",
  };

  window.astralCustomFormSpriteId = function (pokemon) {
    var id = typeof pokemon === "string" ? pokemon :
      (pokemon && (pokemon.speciesForme || pokemon.species || pokemon.id || pokemon.name));
    return localSprites[toID(id)] || "";
  };

  var originalGetPokemonIcon = Dex.getPokemonIcon;
  Dex.getPokemonIcon = function (pokemon, facingLeft) {
    var spriteId = window.astralCustomFormSpriteId(pokemon);
    if (spriteId) {
      var fainted = pokemon && pokemon.fainted ?
        ";opacity:.3;filter:grayscale(100%) brightness(.5)" : "";
      return "background:transparent url(/sprites/pokemonicons/" + spriteId +
        ".png?v=2) no-repeat center center;image-rendering:pixelated" + fainted;
    }
    return originalGetPokemonIcon.call(this, pokemon, facingLeft);
  };
})();

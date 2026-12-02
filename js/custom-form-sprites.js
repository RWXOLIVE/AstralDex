// Local expansion sprites that are not in Showdown's shared sprite sheets.
(function () {
  var localSprites = {
    mosslax: "snorlax-mosslax",
    rotomstereo: "rotom-stereo",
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
        ".png) no-repeat center center;image-rendering:pixelated" + fainted;
    }
    return originalGetPokemonIcon.call(this, pokemon, facingLeft);
  };
})();

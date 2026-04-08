import List "mo:core/List";
import CatalogLib "../lib/catalog";
import CatalogTypes "../types/catalog";

mixin (
  models : List.List<CatalogTypes.BmwModel>,
  colors : List.List<CatalogTypes.ColorVariant>,
  trims : List.List<CatalogTypes.TrimVariant>,
) {
  public query func getModels() : async [CatalogTypes.BmwModel] {
    CatalogLib.getAll(models)
  };

  public query func getModel(id : CatalogTypes.ModelId) : async ?CatalogTypes.BmwModel {
    CatalogLib.getById(models, id)
  };

  public query func getModelColors(modelId : CatalogTypes.ModelId) : async [CatalogTypes.ColorVariant] {
    CatalogLib.getColors(colors, modelId)
  };

  public query func getModelTrims(modelId : CatalogTypes.ModelId) : async [CatalogTypes.TrimVariant] {
    CatalogLib.getTrims(trims, modelId)
  };
};

const yup = require("yup");

const createSchema = yup.object({
  nom: yup.string().min(3, "nom must contain at least 3 characters").required(),
  categorie: yup.string().required("categorie is required"),
  marque: yup.string().required("marque is required"),
  prix: yup.number().moreThan(0, "prix must be greater than 0").required(),
  stock: yup.number().min(0, "stock must be greater than or equal to 0").required(),
  disponible: yup.boolean().optional(),
});

const updateSchema = yup
  .object({
    nom: yup.string().min(3, "nom must contain at least 3 characters").optional(),
    categorie: yup.string().optional(),
    marque: yup.string().optional(),
    prix: yup.number().moreThan(0, "prix must be greater than 0").optional(),
    stock: yup.number().min(0, "stock must be greater than or equal to 0").optional(),
    disponible: yup.boolean().optional(),
  })
  .test("has-content", "at least one product field is required", (value) =>
    Boolean(value && Object.keys(value).length)
  );

module.exports = async (req, res, next) => {
  try {
    const schema = req.method === "PUT" ? updateSchema : createSchema;
    await schema.validate(req.body, { abortEarly: false });
    next();
  } catch (err) {
    res.status(400).json({
      message: "Validation failed",
      errors: err.errors || [err.message],
    });
  }
};

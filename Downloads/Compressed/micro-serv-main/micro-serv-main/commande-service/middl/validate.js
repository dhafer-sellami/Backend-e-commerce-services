const yup = require("yup");

const createSchema = yup.object({
  clientNom: yup
    .string()
    .min(3, "clientNom must contain at least 3 characters")
    .required(),
  clientEmail: yup.string().email("clientEmail must be a valid email").required(),
  quantite: yup.number().moreThan(0, "quantite must be greater than 0").required(),
  prixTotal: yup.number().min(0, "prixTotal must be greater than or equal to 0").required(),
  dateCommande: yup.date().optional(),
  adresseLivraison: yup.string().required("adresseLivraison is required"),
});

const updateSchema = yup
  .object({
    clientNom: yup.string().min(3, "clientNom must contain at least 3 characters").optional(),
    clientEmail: yup.string().email("clientEmail must be a valid email").optional(),
    quantite: yup.number().moreThan(0, "quantite must be greater than 0").optional(),
    prixTotal: yup.number().min(0, "prixTotal must be greater than or equal to 0").optional(),
    dateCommande: yup.date().optional(),
    adresseLivraison: yup.string().optional(),
  })
  .test("has-content", "at least one order field is required", (value) =>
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

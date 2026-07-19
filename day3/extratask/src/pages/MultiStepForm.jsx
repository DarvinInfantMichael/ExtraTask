import { useReducer } from "react";

const initialState = {
  step: 1,

  personal: {
    name: "",
    email: "",
  },

  address: {
    city: "",
    country: "",
  },
};

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_PERSONAL":
      return {
        ...state,
        personal: {
          ...state.personal,
          ...action.payload,
        },
      };

    case "UPDATE_ADDRESS":
      return {
        ...state,
        address: {
          ...state.address,
          ...action.payload,
        },
      };

    case "NEXT":
      return {
        ...state,
        step: state.step + 1,
      };

    case "BACK":
      return {
        ...state,
        step: state.step - 1,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

const MultiStepForm = () => {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const handlePersonalChange = (e) => {
    dispatch({
      type: "UPDATE_PERSONAL",
      payload: {
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleAddressChange = (e) => {
    dispatch({
      type: "UPDATE_ADDRESS",
      payload: {
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleNext = () => {
    dispatch({
      type: "NEXT",
    });
  };

  const handleBack = () => {
    dispatch({
      type: "BACK",
    });
  };

  const handleSubmit = () => {
    console.log("Final Form Data:", state);

    alert("Form submitted successfully");

    dispatch({
      type: "RESET",
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">

      <div className="mx-auto max-w-xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            3-Step Form
          </h1>

          <p className="mt-2 text-slate-500">
            Complete your information step by step
          </p>
        </div>

        {/* STEP INDICATOR */}

        <div className="mb-8 flex items-center justify-center gap-3">

          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                state.step >= step
                  ? "bg-blue-600 text-white"
                  : "bg-slate-300 text-slate-600"
              }`}
            >
              {step}
            </div>
          ))}

        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          {/* STEP 1 */}

          {state.step === 1 && (
            <div>

              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Personal Information
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={state.personal.name}
                    onChange={handlePersonalChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={state.personal.email}
                    onChange={handlePersonalChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

              </div>

              <button
                onClick={handleNext}
                className="mt-8 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Next
              </button>

            </div>
          )}

          {/* STEP 2 */}

          {state.step === 2 && (
            <div>

              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Address Information
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    value={state.address.city}
                    onChange={handleAddressChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    placeholder="Enter your country"
                    value={state.address.country}
                    onChange={handleAddressChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

              </div>

              <div className="mt-8 flex gap-4">

                <button
                  onClick={handleBack}
                  className="w-full rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Back
                </button>

                <button
                  onClick={handleNext}
                  className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Next
                </button>

              </div>

            </div>
          )}

          {/* STEP 3 */}

          {state.step === 3 && (
            <div>

              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Review Your Information
              </h2>

              <div className="space-y-6">

                <div className="rounded-xl bg-slate-50 p-5">

                  <h3 className="mb-4 text-lg font-semibold text-slate-900">
                    Personal Information
                  </h3>

                  <div className="space-y-2 text-slate-600">

                    <p>
                      <span className="font-semibold text-slate-900">
                        Name:
                      </span>{" "}
                      {state.personal.name}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-900">
                        Email:
                      </span>{" "}
                      {state.personal.email}
                    </p>

                  </div>

                </div>

                <div className="rounded-xl bg-slate-50 p-5">

                  <h3 className="mb-4 text-lg font-semibold text-slate-900">
                    Address Information
                  </h3>

                  <div className="space-y-2 text-slate-600">

                    <p>
                      <span className="font-semibold text-slate-900">
                        City:
                      </span>{" "}
                      {state.address.city}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-900">
                        Country:
                      </span>{" "}
                      {state.address.country}
                    </p>

                  </div>

                </div>

              </div>

              <div className="mt-8 flex gap-4">

                <button
                  onClick={handleBack}
                  className="w-full rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Back
                </button>

                <button
                  onClick={handleSubmit}
                  className="w-full rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  Submit
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default MultiStepForm;
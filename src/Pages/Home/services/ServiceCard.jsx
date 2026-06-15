const ServiceCard = ({ service }) => {
    const { title, description, icon: Icon } = service;

    return (
        <div
            className="
            card bg-base-100 shadow-md border border-gray-100
            transition duration-300

            hover:bg-[#A1C94C]      /* ✅ ADDED - green background on hover */
            hover:text-white        /* ✅ ADDED - text turns white */
            hover:shadow-xl
            group                   /* ✅ ADDED - allows children to react to hover */
            "
        >

            <div className="card-body items-center text-center">

                <div
                    className="
                    text-primary text-4xl mb-3
                    group-hover:text-white   /* ✅ ADDED - icon turns white */
                    "
                >
                    <Icon />
                </div>

                <h3 className="card-title text-lg font-semibold">
                    {title}
                </h3>

                <p
                    className="
                    text-sm text-gray-500
                    group-hover:text-white   /* ✅ ADDED - description turns white */
                    "
                >
                    {description}
                </p>

            </div>

        </div>
    );
};

export default ServiceCard;
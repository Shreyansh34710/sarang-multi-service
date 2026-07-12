export default function SectionHeading({

    title,

    subtitle,

    label,

    center = true,

}) {

    return (

        <div
            className={`max-w-3xl mb-16 ${center
                    ?
                    "text-center mx-auto"
                    :
                    ""
                }`}>

            <span
                className="uppercase tracking-[4px] text-primary font-semibold"
            >

                {label}

            </span>

            <h2
                className="text-4xl md:text-5xl font-bold mt-4"
            >

                {title}

            </h2>

            <p
                className="mt-6 text-gray-600 leading-8"
            >

                {subtitle}

            </p>

        </div>

    )

}
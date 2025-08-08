const AboutPage = () => {
  return (
    <div className="max-w-[1200px] mb-4 mx-auto lg:my-4 flex flex-col lg:flex-row justify-between items-start lg:items-center lg:mt-8 gap-4 overflow-x-hidden">
      <div className="w-full space-y-6 text-base leading-relaxed break-words">
        <h1 className="text-2xl md:text-3xl font-bold">About This Project</h1>

        <p>
          This is a simple Todo Management System built using React and
          TailwindCSS. It includes basic authentication, which stores user
          information in the browser's <code>localStorage</code>. You can create
          your todos and and filter those todos by the title, category and tags.
        </p>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            👤 User Authentication
          </h2>
          <p>
            When a user register, their information is stored in{' '}
            <code>localStorage</code> in the following format:
          </p>

          <div className="overflow-x-auto">
            <pre className="bg-black border-2 text-sm p-4 my-2 rounded-md min-w-full whitespace-pre-wrap">
              {`{
  "vishal@gmail.com": {
    "username": "Vishal Sharma",
    "password": "123456"
  }
}`}
            </pre>
          </div>

          <p className="mt-2">
            The email is used as the key, and the value is an object containing
            the username and password. This method is only for learning purposes
            and should not be used in production.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            🚀 How to Run the Project Locally
          </h2>

          <ol className="list-decimal list-inside space-y-2">
            <li>
              Make sure you have <strong>Node.js</strong> and{' '}
              <strong>pnpm</strong> installed.
            </li>
            <li>Clone the repository:</li>
            <div className="overflow-x-auto">
              <pre className="bg-black border-2 text-sm p-3 rounded-md min-w-full whitespace-pre-wrap">
                git clone
                https://github.com/Stratex-Aus/technical-interview-base
              </pre>
            </div>

            <li>Navigate to the project directory:</li>
            <div className="overflow-x-auto">
              <pre className="bg-black border-2 text-sm p-3 rounded-md min-w-full whitespace-pre-wrap">
                cd your-project <br />
                cd client
              </pre>
            </div>

            <li>
              Install dependencies using <strong>pnpm</strong>:
            </li>
            <div className="overflow-x-auto">
              <pre className="bg-black border-2 text-sm p-3 rounded-md min-w-full whitespace-pre-wrap">
                pnpm install
              </pre>
            </div>

            <li>Start the development server:</li>
            <div className="overflow-x-auto">
              <pre className="bg-black border-2 text-sm p-3 rounded-md min-w-full whitespace-pre-wrap">
                pnpm dev
              </pre>
            </div>

            <li>
              Visit{' '}
              <a
                href="http://localhost:5173"
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline break-all"
              >
                http://localhost:5173
              </a>{' '}
              in your browser to see the app.
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;

import { Button } from "@/components/Button";
import { Gender } from "@/types/types";

export function VoteDialog({
  ref,
  onSubmit,
  gender,
}: {
  ref: any;
  onSubmit: Function;
  gender: Gender | "";
}) {

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const details = formData.get("details") as string;
    const name = formData.get("name") as string;

    onSubmit({
      details: details.trim(),
      gender,
      name: name.trim()
    });

    event.currentTarget.reset();
  }

  const isMale = gender === "MALE";

  const headingStyle = {
    color: isMale ? "#8ec5ff" : "#ffa2a2",
  };

  const buttonStyle = {
    backgroundColor: isMale ? "#8ec5ff" : "#ffa2a2",
    outlineColor: isMale ? "#8ec5ff" : "#ffa2a2",
  };

  return (
    <dialog
      ref={ref}
      className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md rounded-lg shadow-2xl p-6 flex-col"
    >
      <form onSubmit={submit} className="flex flex-col gap-2">
        <h2 style={headingStyle} className="text-2xl font-bold text-center m-0">
          Quase lá...
        </h2>

        <label
          htmlFor="babys-details"
          className="text-gray-600 font-medium"
        >
          Como você acha que ele será?
        </label>
        <textarea
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-gray-500 focus:ring-2"
          placeholder="Ex: Pretinho do cabelo cri-cri fogueado"
          required
          name="details"
        />

        <label
          htmlFor="babys-details"
          className="text-gray-600 font-medium"
        >
          Qual nome você daria ao neném?
        </label>
        <input
          type="text"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-gray-500 focus:ring-2"
          placeholder="Ex: Joségledson"
          required
          name="name"
        />

        <Button className="mt-2" content="Votar" type="submit" style={buttonStyle} />
      </form>
    </dialog>
  );
}

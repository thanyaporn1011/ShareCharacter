import CharacterShare from "./characterShare";

export default function CharacterPage({ params }: any) {
  const { characterId } = params;

  return <CharacterShare characterId={characterId} />;
}

import CarrousselImages from "../../utils/CarrousselBarrel";
import { Project } from "../../components/shared/project/Project";


export function Portfolio() {
	return (
		<section className="px-8">
			<h1 className="py-16 text-center text-3xl">
				<strong>A Transformare</strong>
			</h1>

			<Project title="Projeto Exemplo [1]" images={CarrousselImages} />
			<Project title="Projeto Exemplo [2]" images={CarrousselImages} />
			<Project title="Projeto Exemplo [3]" images={CarrousselImages} />
		</section>
	);
}

import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
} from "@react-pdf/renderer";

import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingBottom: 38,
    paddingHorizontal: 44,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#202938",
    lineHeight: 1.4,
  },
header: {
  marginBottom: 15,
  borderBottom: "1 solid #cbd5e1",
  paddingBottom: 12,
},

name: {
  fontSize: 25,
  lineHeight: 1.3,
  fontFamily: "Helvetica-Bold",
  color: "#111827",
  marginBottom: 10,
},

title: {
  fontSize: 11,
  lineHeight: 1.5,
  color: "#426a9e",
  marginBottom: 8,
},
  contact: {
    fontSize: 8,
    color: "#475569",
  },
  section: {
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#315d91",
    borderBottom: "1 solid #cbd5e1",
    paddingBottom: 3,
    marginBottom: 7,
  },
  paragraph: {
    fontSize: 9,
    marginBottom: 4,
  },
  bold: {
    fontFamily: "Helvetica-Bold",
  },
  muted: {
    color: "#64748b",
    fontSize: 8,
  },
  project: {
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
  },
  projectDescription: {
    fontSize: 8,
    marginTop: 2,
  },
  projectTech: {
    fontSize: 8,
    color: "#52647a",
    marginTop: 2,
  },
  link: {
    color: "#315d91",
    textDecoration: "none",
  },
});

export default function ResumeDocument() {
  return (
    <Document
      title={`${portfolio.name} - Resume`}
      author={portfolio.name}
      subject="Software Engineering Resume"
    >
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.name}>{portfolio.name}</Text>

          <Text style={styles.title}>
            {portfolio.subtitle}
          </Text>

          <Text style={styles.contact}>
            {portfolio.location}  |  {portfolio.email}
          </Text>

          <Text style={styles.contact}>
            <Link
              src={portfolio.social.github}
              style={styles.link}
            >
              GitHub
            </Link>
            {"  |  "}
            <Link
              src={portfolio.social.linkedin}
              style={styles.link}
            >
              LinkedIn
            </Link>
          </Text>
        </View>

        {/* SUMMARY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            PROFESSIONAL SUMMARY
          </Text>

          <Text style={styles.paragraph}>
            {portfolio.subtitle} pursuing a{" "}
            {portfolio.degree} at {portfolio.college}.
            Interested in software development, problem
            solving and algorithmic thinking.
          </Text>
        </View>

        {/* EDUCATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            EDUCATION
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>
              {portfolio.degree}
            </Text>
          </Text>

          <Text style={styles.paragraph}>
            {portfolio.college}
          </Text>

          <Text style={styles.muted}>
            {portfolio.year} | Expected Graduation:{" "}
            {portfolio.graduation}
          </Text>
        </View>

        {/* SKILLS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            TECHNICAL SKILLS
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Languages: </Text>
            {portfolio.languages.join(", ")}
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Core Concepts: </Text>
            {portfolio.concepts.join(", ")}
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Interests: </Text>
            {portfolio.interests.join(", ")}
          </Text>
        </View>

        {/* PROJECTS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            PROJECTS
          </Text>

          {projects.map((project) => (
            <View
              key={project.title}
              style={styles.project}
              wrap={false}
            >
              <Text style={styles.projectTitle}>
                {project.title}
              </Text>

              <Text style={styles.projectDescription}>
                {project.description}
              </Text>

              {project.technologies.length > 0 && (
                <Text style={styles.projectTech}>
                  Technologies:{" "}
                  {project.technologies.join(", ")}
                </Text>
              )}

              <Link
                src={project.link}
                style={styles.link}
              >
                View Project
              </Link>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}

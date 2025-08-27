import { Container } from "./styles";
import PropTypes from "prop-types";

function ScaleImc({children, theme, ...props}) {
  return (
    <Container {...props} theme={theme}>
      {children}
    </Container>
  )
}

ScaleImc.propTypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.string
}

export default ScaleImc;
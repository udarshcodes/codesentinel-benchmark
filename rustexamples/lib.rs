pub fn average(values: &[u32]) -> Option<u32> {
    if values.is_empty() {
        None
    } else {
        Some((values.iter().map(|&value| value as u128).sum::<u128>() / values.len() as u128) as u32)
    }
}

pub fn label(value: &str) -> String {
    value.to_string()
}

fn obsolete_value() -> u32 {
    5
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ordinary_average() {
        assert_eq!(average(&[2, 4]), Some(3));
    }

    #[test]
    fn empty_average() {
        assert_eq!(average(&[]), None);
    }

    #[test]
    fn safe_label() {
        assert_eq!(label("report"), "report");
    }
}

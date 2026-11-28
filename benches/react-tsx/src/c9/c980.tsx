import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2941 } from '../c29/c2941';
import { Component2942 } from '../c29/c2942';
import { Component2943 } from '../c29/c2943';

interface Item980<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode980 { Compact, Expanded, Hidden }

export interface Component980Props extends BaseProps {
  label?: string;
  initialMode?: Mode980;
  children?: ReactNode;
}

function computeItems980(seed: number, size: number): Item980[] {
  const items: Item980[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 819) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component980({ id, depth, className, onSelect, label = 'Component 980', initialMode = Mode980.Compact }: Component980Props) {
  const [mode, setMode] = useState<Mode980>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems980(819, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode980.Compact ? Mode980.Expanded : Mode980.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode980.Hidden) return null;

  return (
    <section className={classNames('component-980', className, mode === Mode980.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode980.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2941 id={id + '-2941'} depth={depth + 1} onSelect={onSelect} />
        <Component2942 id={id + '-2942'} depth={depth + 1} onSelect={onSelect} />
        <Component2943 id={id + '-2943'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

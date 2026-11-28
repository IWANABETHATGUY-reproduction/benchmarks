import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1132 } from '../c11/c1132';
import { Component1133 } from '../c11/c1133';
import { Component1134 } from '../c11/c1134';

interface Item377<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode377 { Compact, Expanded, Hidden }

export interface Component377Props extends BaseProps {
  label?: string;
  initialMode?: Mode377;
  children?: ReactNode;
}

function computeItems377(seed: number, size: number): Item377[] {
  const items: Item377[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 274) % 997 });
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

export function Component377({ id, depth, className, onSelect, label = 'Component 377', initialMode = Mode377.Compact }: Component377Props) {
  const [mode, setMode] = useState<Mode377>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems377(274, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode377.Compact ? Mode377.Expanded : Mode377.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode377.Hidden) return null;

  return (
    <section className={classNames('component-377', className, mode === Mode377.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode377.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1132 id={id + '-1132'} depth={depth + 1} onSelect={onSelect} />
        <Component1133 id={id + '-1133'} depth={depth + 1} onSelect={onSelect} />
        <Component1134 id={id + '-1134'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

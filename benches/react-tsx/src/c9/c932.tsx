import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2797 } from '../c27/c2797';
import { Component2798 } from '../c27/c2798';
import { Component2799 } from '../c27/c2799';

interface Item932<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode932 { Compact, Expanded, Hidden }

export interface Component932Props extends BaseProps {
  label?: string;
  initialMode?: Mode932;
  children?: ReactNode;
}

function computeItems932(seed: number, size: number): Item932[] {
  const items: Item932[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 180) % 997 });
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

export function Component932({ id, depth, className, onSelect, label = 'Component 932', initialMode = Mode932.Compact }: Component932Props) {
  const [mode, setMode] = useState<Mode932>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems932(180, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode932.Compact ? Mode932.Expanded : Mode932.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode932.Hidden) return null;

  return (
    <section className={classNames('component-932', className, mode === Mode932.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode932.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2797 id={id + '-2797'} depth={depth + 1} onSelect={onSelect} />
        <Component2798 id={id + '-2798'} depth={depth + 1} onSelect={onSelect} />
        <Component2799 id={id + '-2799'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

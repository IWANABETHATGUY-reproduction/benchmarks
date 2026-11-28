import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2770 } from '../c27/c2770';
import { Component2771 } from '../c27/c2771';
import { Component2772 } from '../c27/c2772';

interface Item923<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode923 { Compact, Expanded, Hidden }

export interface Component923Props extends BaseProps {
  label?: string;
  initialMode?: Mode923;
  children?: ReactNode;
}

function computeItems923(seed: number, size: number): Item923[] {
  const items: Item923[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 648) % 997 });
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

export function Component923({ id, depth, className, onSelect, label = 'Component 923', initialMode = Mode923.Compact }: Component923Props) {
  const [mode, setMode] = useState<Mode923>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems923(648, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode923.Compact ? Mode923.Expanded : Mode923.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode923.Hidden) return null;

  return (
    <section className={classNames('component-923', className, mode === Mode923.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode923.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2770 id={id + '-2770'} depth={depth + 1} onSelect={onSelect} />
        <Component2771 id={id + '-2771'} depth={depth + 1} onSelect={onSelect} />
        <Component2772 id={id + '-2772'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

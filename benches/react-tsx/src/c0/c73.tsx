import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component220 } from '../c2/c220';
import { Component221 } from '../c2/c221';
import { Component222 } from '../c2/c222';

interface Item73<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode73 { Compact, Expanded, Hidden }

export interface Component73Props extends BaseProps {
  label?: string;
  initialMode?: Mode73;
  children?: ReactNode;
}

function computeItems73(seed: number, size: number): Item73[] {
  const items: Item73[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 131) % 997 });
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

export function Component73({ id, depth, className, onSelect, label = 'Component 73', initialMode = Mode73.Compact }: Component73Props) {
  const [mode, setMode] = useState<Mode73>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems73(131, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode73.Compact ? Mode73.Expanded : Mode73.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode73.Hidden) return null;

  return (
    <section className={classNames('component-73', className, mode === Mode73.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode73.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component220 id={id + '-220'} depth={depth + 1} onSelect={onSelect} />
        <Component221 id={id + '-221'} depth={depth + 1} onSelect={onSelect} />
        <Component222 id={id + '-222'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

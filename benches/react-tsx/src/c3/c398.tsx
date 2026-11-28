import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1195 } from '../c11/c1195';
import { Component1196 } from '../c11/c1196';
import { Component1197 } from '../c11/c1197';

interface Item398<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode398 { Compact, Expanded, Hidden }

export interface Component398Props extends BaseProps {
  label?: string;
  initialMode?: Mode398;
  children?: ReactNode;
}

function computeItems398(seed: number, size: number): Item398[] {
  const items: Item398[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 391) % 997 });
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

export function Component398({ id, depth, className, onSelect, label = 'Component 398', initialMode = Mode398.Compact }: Component398Props) {
  const [mode, setMode] = useState<Mode398>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems398(391, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode398.Compact ? Mode398.Expanded : Mode398.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode398.Hidden) return null;

  return (
    <section className={classNames('component-398', className, mode === Mode398.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode398.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1195 id={id + '-1195'} depth={depth + 1} onSelect={onSelect} />
        <Component1196 id={id + '-1196'} depth={depth + 1} onSelect={onSelect} />
        <Component1197 id={id + '-1197'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

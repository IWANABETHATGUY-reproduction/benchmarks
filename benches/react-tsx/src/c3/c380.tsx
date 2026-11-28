import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1141 } from '../c11/c1141';
import { Component1142 } from '../c11/c1142';
import { Component1143 } from '../c11/c1143';

interface Item380<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode380 { Compact, Expanded, Hidden }

export interface Component380Props extends BaseProps {
  label?: string;
  initialMode?: Mode380;
  children?: ReactNode;
}

function computeItems380(seed: number, size: number): Item380[] {
  const items: Item380[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 629) % 997 });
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

export function Component380({ id, depth, className, onSelect, label = 'Component 380', initialMode = Mode380.Compact }: Component380Props) {
  const [mode, setMode] = useState<Mode380>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems380(629, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode380.Compact ? Mode380.Expanded : Mode380.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode380.Hidden) return null;

  return (
    <section className={classNames('component-380', className, mode === Mode380.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode380.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1141 id={id + '-1141'} depth={depth + 1} onSelect={onSelect} />
        <Component1142 id={id + '-1142'} depth={depth + 1} onSelect={onSelect} />
        <Component1143 id={id + '-1143'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

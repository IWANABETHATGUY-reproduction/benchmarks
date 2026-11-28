import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1726 } from '../c17/c1726';
import { Component1727 } from '../c17/c1727';
import { Component1728 } from '../c17/c1728';

interface Item575<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode575 { Compact, Expanded, Hidden }

export interface Component575Props extends BaseProps {
  label?: string;
  initialMode?: Mode575;
  children?: ReactNode;
}

function computeItems575(seed: number, size: number): Item575[] {
  const items: Item575[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 827) % 997 });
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

export function Component575({ id, depth, className, onSelect, label = 'Component 575', initialMode = Mode575.Compact }: Component575Props) {
  const [mode, setMode] = useState<Mode575>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems575(827, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode575.Compact ? Mode575.Expanded : Mode575.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode575.Hidden) return null;

  return (
    <section className={classNames('component-575', className, mode === Mode575.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode575.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1726 id={id + '-1726'} depth={depth + 1} onSelect={onSelect} />
        <Component1727 id={id + '-1727'} depth={depth + 1} onSelect={onSelect} />
        <Component1728 id={id + '-1728'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

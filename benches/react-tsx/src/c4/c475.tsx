import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1426 } from '../c14/c1426';
import { Component1427 } from '../c14/c1427';
import { Component1428 } from '../c14/c1428';

interface Item475<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode475 { Compact, Expanded, Hidden }

export interface Component475Props extends BaseProps {
  label?: string;
  initialMode?: Mode475;
  children?: ReactNode;
}

function computeItems475(seed: number, size: number): Item475[] {
  const items: Item475[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 174) % 997 });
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

export function Component475({ id, depth, className, onSelect, label = 'Component 475', initialMode = Mode475.Compact }: Component475Props) {
  const [mode, setMode] = useState<Mode475>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems475(174, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode475.Compact ? Mode475.Expanded : Mode475.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode475.Hidden) return null;

  return (
    <section className={classNames('component-475', className, mode === Mode475.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode475.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1426 id={id + '-1426'} depth={depth + 1} onSelect={onSelect} />
        <Component1427 id={id + '-1427'} depth={depth + 1} onSelect={onSelect} />
        <Component1428 id={id + '-1428'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

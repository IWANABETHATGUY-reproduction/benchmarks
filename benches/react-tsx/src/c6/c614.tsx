import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1843 } from '../c18/c1843';
import { Component1844 } from '../c18/c1844';
import { Component1845 } from '../c18/c1845';

interface Item614<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode614 { Compact, Expanded, Hidden }

export interface Component614Props extends BaseProps {
  label?: string;
  initialMode?: Mode614;
  children?: ReactNode;
}

function computeItems614(seed: number, size: number): Item614[] {
  const items: Item614[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 817) % 997 });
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

export function Component614({ id, depth, className, onSelect, label = 'Component 614', initialMode = Mode614.Compact }: Component614Props) {
  const [mode, setMode] = useState<Mode614>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems614(817, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode614.Compact ? Mode614.Expanded : Mode614.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode614.Hidden) return null;

  return (
    <section className={classNames('component-614', className, mode === Mode614.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode614.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1843 id={id + '-1843'} depth={depth + 1} onSelect={onSelect} />
        <Component1844 id={id + '-1844'} depth={depth + 1} onSelect={onSelect} />
        <Component1845 id={id + '-1845'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

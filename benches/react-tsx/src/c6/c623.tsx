import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1870 } from '../c18/c1870';
import { Component1871 } from '../c18/c1871';
import { Component1872 } from '../c18/c1872';

interface Item623<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode623 { Compact, Expanded, Hidden }

export interface Component623Props extends BaseProps {
  label?: string;
  initialMode?: Mode623;
  children?: ReactNode;
}

function computeItems623(seed: number, size: number): Item623[] {
  const items: Item623[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 537) % 997 });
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

export function Component623({ id, depth, className, onSelect, label = 'Component 623', initialMode = Mode623.Compact }: Component623Props) {
  const [mode, setMode] = useState<Mode623>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems623(537, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode623.Compact ? Mode623.Expanded : Mode623.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode623.Hidden) return null;

  return (
    <section className={classNames('component-623', className, mode === Mode623.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode623.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1870 id={id + '-1870'} depth={depth + 1} onSelect={onSelect} />
        <Component1871 id={id + '-1871'} depth={depth + 1} onSelect={onSelect} />
        <Component1872 id={id + '-1872'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

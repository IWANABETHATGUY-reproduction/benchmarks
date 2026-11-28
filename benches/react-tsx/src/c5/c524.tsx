import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1573 } from '../c15/c1573';
import { Component1574 } from '../c15/c1574';
import { Component1575 } from '../c15/c1575';

interface Item524<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode524 { Compact, Expanded, Hidden }

export interface Component524Props extends BaseProps {
  label?: string;
  initialMode?: Mode524;
  children?: ReactNode;
}

function computeItems524(seed: number, size: number): Item524[] {
  const items: Item524[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 198) % 997 });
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

export function Component524({ id, depth, className, onSelect, label = 'Component 524', initialMode = Mode524.Compact }: Component524Props) {
  const [mode, setMode] = useState<Mode524>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems524(198, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode524.Compact ? Mode524.Expanded : Mode524.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode524.Hidden) return null;

  return (
    <section className={classNames('component-524', className, mode === Mode524.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode524.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1573 id={id + '-1573'} depth={depth + 1} onSelect={onSelect} />
        <Component1574 id={id + '-1574'} depth={depth + 1} onSelect={onSelect} />
        <Component1575 id={id + '-1575'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}

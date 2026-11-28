import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1339 } from '../c13/c1339';
import { Component1340 } from '../c13/c1340';
import { Component1341 } from '../c13/c1341';

interface Item446<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode446 { Compact, Expanded, Hidden }

export interface Component446Props extends BaseProps {
  label?: string;
  initialMode?: Mode446;
  children?: ReactNode;
}

function computeItems446(seed: number, size: number): Item446[] {
  const items: Item446[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 892) % 997 });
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

export function Component446({ id, depth, className, onSelect, label = 'Component 446', initialMode = Mode446.Compact }: Component446Props) {
  const [mode, setMode] = useState<Mode446>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems446(892, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode446.Compact ? Mode446.Expanded : Mode446.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode446.Hidden) return null;

  return (
    <section className={classNames('component-446', className, mode === Mode446.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode446.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1339 id={id + '-1339'} depth={depth + 1} onSelect={onSelect} />
        <Component1340 id={id + '-1340'} depth={depth + 1} onSelect={onSelect} />
        <Component1341 id={id + '-1341'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
